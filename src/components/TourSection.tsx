type Props = {
  title: string;
  emptyText: string;
  children: React.ReactNode;
  hasItems: boolean;
};

export default function TourSection({ title, emptyText, children, hasItems }: Props) {
  return (
    <section className="tour-section">
      <h4>{title}</h4>
      {hasItems ? <div className="tour-grid">{children}</div> : <p className="empty-text">{emptyText}</p>}
    </section>
  );
}