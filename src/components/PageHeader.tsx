import BackButton from './BackButton';

interface PageHeaderProps {
  title: string;
  backTo: string;
}

export default function PageHeader({ title, backTo }: PageHeaderProps) {
  return (
    <header>
      <BackButton to={backTo} />
      <h1 className="page-header__title">{title}</h1>
    </header>
  );
}