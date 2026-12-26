import { useState } from 'react'
import { useForm } from 'react-hook-form'

type Values = {
  name: string
  email: string
  message: string
}

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<Values>()
  const [sent, setSent] = useState(false)

  const onSubmit = (values: Values) => {
    const subject = encodeURIComponent(`[ThinkThenRun] ${values.name} 문의`)
    const body = encodeURIComponent(
      `이름: ${values.name}\n이메일: ${values.email}\n\n${values.message}`
    )
    window.location.href = `mailto:hello@thinkthenrun.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-6 grid gap-3 rounded-2xl bg-white/95 p-4 text-ink sm:p-5"
      noValidate
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-xs font-semibold text-muted">
          이름
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            aria-errormessage={errors.name ? 'contact-name-error' : undefined}
            {...register('name', { required: '이름을 입력해 주세요.' })}
            className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-rose-400 focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2"
          />
          {errors.name && (
            <span id="contact-name-error" role="alert" className="text-[11px] font-medium text-rose-600">
              {errors.name.message}
            </span>
          )}
        </label>

        <label className="grid gap-1 text-xs font-semibold text-muted">
          이메일
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            aria-errormessage={errors.email ? 'contact-email-error' : undefined}
            {...register('email', {
              required: '이메일을 입력해 주세요.',
              pattern: { value: /^\S+@\S+\.\S+$/, message: '올바른 이메일 형식이 아닙니다.' }
            })}
            className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-rose-400 focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2"
          />
          {errors.email && (
            <span id="contact-email-error" role="alert" className="text-[11px] font-medium text-rose-600">
              {errors.email.message}
            </span>
          )}
        </label>
      </div>

      <label className="grid gap-1 text-xs font-semibold text-muted">
        문의 내용
        <textarea
          id="contact-message"
          rows={4}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          aria-errormessage={errors.message ? 'contact-message-error' : undefined}
          {...register('message', {
            required: '문의 내용을 입력해 주세요.',
            minLength: { value: 10, message: '10자 이상 입력해 주세요.' }
          })}
          className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-rose-400 focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2"
        />
        {errors.message && (
          <span id="contact-message-error" role="alert" className="text-[11px] font-medium text-rose-600">
            {errors.message.message}
          </span>
        )}
      </label>

      <button
        type="submit"
        className="rounded-xl bg-ink px-4 py-2.5 text-sm font-bold text-white transition hover:bg-ink/85"
      >
        보내기 (메일 앱 열기)
      </button>

      {sent && (
        <p role="status" aria-live="polite" className="text-xs text-muted">
          메일 앱이 열리지 않으면 hello@thinkthenrun.com으로 직접 보내주세요.
        </p>
      )}
    </form>
  )
}
