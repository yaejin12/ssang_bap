type Props = {
  title: string;
  sub: string;
};

function StepHeader({ title, sub }: Props) {
  return (
    <div className="pt-8 pb-6">
      <h2 className="text-[16px] font-extrabold">{title}</h2>
      <p className="mt-2 text-xs text-text-quaternary">{sub}</p>
    </div>
  );
}

export default StepHeader;
