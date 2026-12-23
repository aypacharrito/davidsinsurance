import Link from "next/link";

export default function NotFound(){
  return <section className="inner shell">
    <h1>We can’t find that page.</h1>
    <p className="lead">It may have moved. The guides and the contact page are a good place to start.</p>
    <div className="actions"><Link className="button primary" href="/">Go to the home page</Link><a className="button secondary" href="/es">Español</a></div>
  </section>;
}
