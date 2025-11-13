import Accordion from '@/components/common/Accordion'

type Props = {
  data: {
    id: string
    answer: string
    question: string
  }[]
}

const FaqsListingBlock = async ({ data }: Props) => {
  return (
    <div className="space-y-6">
      {data.map(({ question, answer, id }, i) => (
        <Accordion
          key={id}
          defaultExpanded={!i}
          heading={`Q${i + 1}: ${question}`}
        >
          {answer}
        </Accordion>
      ))}
    </div>
  )
}

export default FaqsListingBlock
