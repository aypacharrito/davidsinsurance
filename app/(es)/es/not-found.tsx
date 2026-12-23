import Link from "next/link";

export default function NotFound(){
  return <section className="inner shell">
    <h1>No encontramos esa página.</h1>
    <p className="lead">Tal vez cambió de lugar. Puedes empezar por las guías.</p>
    <div className="actions"><Link className="button primary" href="/es">Ir al inicio</Link><a className="button secondary" href="/">English</a></div>
  </section>;
}
