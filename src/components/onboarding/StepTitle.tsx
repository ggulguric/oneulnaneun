type StepTitleProps = {
  children: React.ReactNode;
};

export function StepTitle({ children }: StepTitleProps) {
  return (
    <h2 className="mb-6 font-display text-xl font-bold leading-snug text-brown-text">
      {children}
    </h2>
  );
}
