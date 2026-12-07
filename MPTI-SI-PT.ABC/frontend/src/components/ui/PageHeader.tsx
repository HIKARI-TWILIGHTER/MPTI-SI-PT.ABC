interface Props {
  title: string;
  breadcrumb?: string[];
  action?: React.ReactNode;
}

export default function PageHeader({ title, breadcrumb, action }: Props) {
  return (
    <div className="top-bar">
      <div>
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="breadcrumb">
            {breadcrumb.map((item, i) => (
              <span key={i}>
                {i > 0 && <span> &rsaquo; </span>}{item}
              </span>
            ))}
          </div>
        )}
        <h1>{title}</h1>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
