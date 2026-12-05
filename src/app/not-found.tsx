import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page narrow">
      <p className="kicker">Fora de quadro</p>
      <h1>Esta cena ficou de fora.</h1>
      <p className="lede">A página que você procurou não existe ou mudou de lugar.</p>
      <p><Link href="/" className="btn btn-primary">Voltar ao início</Link></p>
    </div>
  );
}
