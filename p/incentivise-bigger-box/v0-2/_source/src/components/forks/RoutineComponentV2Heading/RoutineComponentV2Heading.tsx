// Markup taken out of src/components/website/routine/RoutineComponentV2.tsx:32-32 for this project. The original is not touched: what is changed here is what is proposed.
type Props = {
  headline: string;
};

export function RoutineComponentV2Heading({ headline }: Props) {
  return (
    <h2 className="font-book text-[34px] leading-[34px] tracking-[-0.68px] text-dark lg:text-[48px] lg:leading-12.5 lg:tracking-[-0.96px] [&_em]:font-book-italic">{headline}</h2>
  );
}
