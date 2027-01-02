import { useEffect, useState } from 'react'
import { FIELDS, MAJORS, majorById, type FieldId } from '../lib/career'
import { field as fieldClass } from './ui'

/** 계열을 고르거나 이름을 적어 학과를 고릅니다. */
export default function MajorPicker({ value, onPick }: { value: string; onPick: (id: string) => void }) {
  const [group, setGroup] = useState<FieldId>(majorById(value)!.field)
  const [query, setQuery] = useState('')
  useEffect(() => setGroup(majorById(value)!.field), [value])
  const word = query.replace(/\s/g, '')
  const list = word
    ? MAJORS.filter((item) => `${item.name}${item.intro}${item.learn}`.replace(/\s/g, '').includes(word))
    : MAJORS.filter((item) => item.field === group)

  return (
    <div className="flex flex-col gap-5">
      <div className="grid items-end gap-x-8 gap-y-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div role="group" aria-label="계열" className="grid grid-cols-4 gap-2 lg:grid-cols-7">
          {FIELDS.map((item) => {
            const on = !word && item.id === group
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setQuery('')
                  setGroup(item.id)
                }}
                className={`min-h-[52px] border-2 border-night px-2 text-[17px] font-bold ${on ? 'bg-night text-white' : 'bg-white hover:bg-fog'}`}
              >
                {item.name}
              </button>
            )
          })}
        </div>
        <label className="font-bold">
          학과 이름으로 찾기
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="예: 간호, 컴퓨터, 디자인" className={fieldClass} />
        </label>
      </div>
      <div role="group" aria-label="학과" className="flex flex-wrap gap-2" aria-live="polite">
        {list.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === value}
            onClick={() => onPick(item.id)}
            className={`min-h-[52px] border-2 border-night px-4 text-[17px] font-bold ${
              item.id === value ? 'bg-magenta-deep text-white' : 'bg-white hover:bg-fog'
            }`}
          >
            {item.name}
          </button>
        ))}
        {!list.length && <p className="text-[17px]">맞는 학과가 없습니다. 더 짧은 낱말로 찾아보세요.</p>}
      </div>
    </div>
  )
}
