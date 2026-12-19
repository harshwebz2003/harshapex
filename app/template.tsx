export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="ed-curtain" />
      <div className="ed-page-in">{children}</div>
    </>
  );
}
