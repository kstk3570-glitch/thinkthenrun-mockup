"""Summarize a user-provided MT5 HTML report without changing the source."""
import argparse
import re
from html.parser import HTMLParser
from pathlib import Path

class Cells(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.cells, self.current = [], None
    def handle_starttag(self, tag, attrs):
        if tag in ("td", "th"):
            self.current = []
    def handle_data(self, data):
        if self.current is not None:
            self.current.append(data)
    def handle_endtag(self, tag):
        if tag in ("td", "th") and self.current is not None:
            self.cells.append(" ".join("".join(self.current).split()))
            self.current = None

LABELS = {
    "입금액": ("Initial Deposit", "입금액", "초기 예금"),
    "순이익": ("Total Net Profit", "총 순이익", "순이익"),
    "총수익": ("Gross Profit", "총수익", "누적 수익"),
    "총손실": ("Gross Loss", "총손실", "누적 손실"),
    "PF": ("Profit Factor", "수익 계수"),
    "잔고 최대낙폭": ("Balance Drawdown Maximal", "최대 잔고 하락"),
    "자산 최대낙폭": ("Equity Drawdown Maximal", "최대 자산 하락"),
    "거래수": ("Total Trades", "총 거래횟수", "총 거래 수"),
    "승리거래": ("Profit Trades (% of total)", "수익거래수 (% of total)"),
    "회복계수": ("Recovery Factor", "회복계수"),
    "히스토리품질": ("History Quality", "히스토리 품질"),
    "최대연속손실": ("Maximum consecutive losses ($)", "최대 연속 손해 ($)")
}

def read_text(path):
    raw = Path(path).read_bytes()
    if raw.startswith((b"\xff\xfe", b"\xfe\xff")):
        return raw.decode("utf-16")
    for encoding in ("utf-8-sig", "cp949", "cp1252"):
        try:
            return raw.decode(encoding)
        except UnicodeDecodeError:
            continue
    raise ValueError("Unsupported report encoding")

def parse_report(text):
    parser = Cells()
    parser.feed(text)
    cells = parser.cells
    normalize = lambda s: s.strip().rstrip(":").strip().casefold()
    result = {}
    for key, names in LABELS.items():
        wanted = {normalize(n) for n in names}
        result[key] = next((cells[i+1] for i in range(len(cells)-1)
                            if normalize(cells[i]) in wanted and cells[i+1]), None)
    return result

def number(value):
    if not value:
        return None
    value = value.strip().split("(")[0].strip()
    if not re.fullmatch(r"[+-]?(?:\d{1,3}(?:[ ,]\d{3})+|\d+)(?:\.\d+)?", value):
        return None
    return float(value.replace(",", "").replace(" ", ""))

def markdown(name, metrics):
    lines = [f"# MT5 백테스트 요약 — {name}", ""]
    lines += [f"- {k}: {v if v is not None else '확인 불가'}" for k,v in metrics.items()]
    deposit, net = number(metrics["입금액"]), number(metrics["순이익"])
    if deposit and net is not None:
        lines.append(f"- 수익률: {net/deposit*100:.1f}% · 최종 잔고: {deposit+net:,.2f}")
    quality = re.search(r"(\d+(?:\.\d+)?)\s*%", metrics["히스토리품질"] or "")
    trades = number(metrics["거래수"])
    if quality and float(quality.group(1)) < 90:
        lines.append("- 주의: 히스토리 품질이 90% 미만입니다.")
    if trades is None or trades < 30:
        lines.append("- 주의: 거래 표본이 부족하거나 확인되지 않아 판단을 보류합니다.")
    lines += ["", "과거 시험 결과는 미래 수익을 보장하지 않습니다."]
    return "\n".join(lines) + "\n"

def main():
    p = argparse.ArgumentParser()
    p.add_argument("report", type=Path)
    p.add_argument("--output", type=Path, help="New Markdown file; existing files are never overwritten")
    args = p.parse_args()
    output = markdown(args.report.name, parse_report(read_text(args.report)))
    if args.output:
        with args.output.open("x", encoding="utf-8") as f:
            f.write(output)
    print(output)

if __name__ == "__main__":
    main()
