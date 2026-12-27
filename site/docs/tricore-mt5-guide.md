# TriCore 차트와 MT5 백테스트

## 구성

- `vendor/tricore/tradingview/`에 제공된 Pine v6 원본과 설치 안내를 보관한다.
- `vendor/tricore/mt5/`에 제공된 MT5 지표 EX5 두 개, 차트 템플릿, 안내와 미리보기를 보관한다. 원본 출처 표기는 원본에서 확인한다.
- `vendor/tricore/mt5-reference/SKILL.md`에 제공된 백테스트 절차를 보관한다.
- 서비스의 BTCUSDT·ETHUSDT 화면에 공개 Binance 15분 확정 봉 기반 TriCore 참고 차트를 추가했다. 기존 모의매매 전략과 주문 로직은 그대로 유지한다.

## 차트 사용

서비스 코인 자동매매 페이지에서 박스, 추적선, 보조선을 선택하고 박스 길이, 매도·매수 추적 길이, R 배수를 조절한다. 박스 기본값은 BTC 50봉, 그 외 40봉이다. 추적선 기본값은 매도 15봉, 매수 10봉이다. R은 최근 20봉 실제 변동폭 평균에 기본 3.5배를 곱하며 NAS 계열 기본값은 4.5배다. 보조선에는 종가 볼린저 밴드, 시가 밴드와 이동평균이 포함된다.

화살표는 이전 봉들의 박스를 처음 벗어난 확정 봉에 표시한다. 실시간 봉을 사용하는 Pine 동작, 초기 계산 구간과 데이터 공급자가 달라 TradingView 또는 MT5와 값이 달라질 수 있다. 참고 신호는 자동 주문을 실행하지 않는다. NAS·금 등은 현재 서비스 심볼에 포함되지 않는다.

TradingView에서는 보관된 Pine 파일을 Pine Editor에 열어 차트에 추가한다. MT5에서는 해당 터미널 데이터 폴더의 MQL5/Indicators에 EX5를, Profiles/Templates에 템플릿을 복사한 뒤 탐색기를 새로 고친다. 원본 안내도 함께 확인한다. EX5 소스는 제공되지 않아 내부 동작을 검증하거나 재컴파일하지 않았다.

## MT5 전략 테스트

백테스트에는 별도 EA가 필요하다. 제공된 EX5는 지표이므로 EA로 실행할 수 없다. 전용 portable MT5 폴더에 EA가 준비된 경우 site 폴더에서 다음과 같이 설정 파일을 생성한다.

```powershell
.\coin-worker\run_mt5_backtest.ps1 -PortableTerminal "C:\MT5_Test" -Expert "MyEA" -From 2026-01-01 -To 2026-06-30
```

기본 동작은 설정 파일 생성뿐이다. 전용 터미널임을 확인한 후에만 같은 명령에 `-Execute -DedicatedPortable`을 추가하면 전략 테스터가 실행된다. 기본값은 XAUUSD, H1, 1,000 USD, 레버리지 100, 전체 틱 모델, 270ms 지연이다. 브로커 심볼에 맞게 `-Symbol`을 지정한다. EA 입력값은 `-SetFile`로 지정할 수 있으며 재현성을 위해 필요한 입력값 전체를 명시한다. 실행 중인 동일 터미널은 종료하지 않는다. 제한 시간 초과 시 실행 중인 터미널을 그대로 둔다.

실행 결과는 새 폴더에 보고서와 요약으로 저장된다. 기존 HTML 보고서도 다음과 같이 분석할 수 있다.

```powershell
python .\coin-worker\mt5_report.py .\report.htm --output .\summary.md
```

출력 파일이 이미 있으면 덮어쓰지 않는다. 품질 90% 미만이나 거래 30건 미만은 해석에 주의한다. 실제 MT5 실행과 TradingView 편집기 컴파일은 이 환경에서 확인하지 않았다.
