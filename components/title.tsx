export const SectionTitle = ({
  text,
  desc,
}: {
  text: string;
  desc?: string;
}) => {
  return (
    <div>
      <h1 className="text-center text-4xl md:text-5xl text-white mb-4">
        {text}
      </h1>
      <div className="mx-auto bg-primary h-1 w-24"></div>
      {desc && <p className="text-white/75 text-center my-4 px-2 max-w-xl mx-auto">{desc}</p>}
    </div>
  );
};
