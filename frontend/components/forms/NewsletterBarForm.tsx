'use client'

import { Form } from 'react-aria-components'
import { type FormEvent, useState } from 'react'
import { MdOutlineNotificationsActive } from 'react-icons/md'

import { classnames } from '@/utils'
import Button from '@/components/common/Button'
import InputField from '@/components/common/InputField'

interface NewsletterBarFormProps {
  fieldClassName?: string
  buttonClassName?: string
}

const NewsletterBarForm = ({
  fieldClassName,
  buttonClassName,
}: NewsletterBarFormProps) => {
  const [email, setEmail] = useState('')

  const submitNewsletterForm = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
  }

  return (
    <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
      <div className="text-center md:text-left">
        <h3 className="text-primary text-xl font-semibold">
          Subscribe for updates
        </h3>
        <p>
          Receive resources & tools that can help you prepare for the future.
          You can cancel anytime.
        </p>
      </div>

      <Form
        className="shadow-primary/20 flex rounded-lg shadow"
        onSubmit={submitNewsletterForm}
      >
        <InputField
          isRequired
          type="email"
          value={email}
          name="newsletter"
          onChange={setEmail}
          aria-label="Newsletter Email"
          placeholder="Enter your email"
          inputClassName={`rounded-r-none md:w-60 md:focus:w-80 bg-white ${fieldClassName}`}
        />
        <Button
          size="big"
          type="submit"
          theme="primary"
          className={classnames('max-w-min rounded-s-none', buttonClassName)}
        >
          <MdOutlineNotificationsActive /> Subscribe
        </Button>
      </Form>
    </div>
  )
}

export default NewsletterBarForm
