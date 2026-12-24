import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="footer">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4 md:px-8">
        <div>
          <p className="wordmark text-[1.2rem]">Lithos Paris</p>
          <p className="mt-4 max-w-xs text-sm leading-7 text-[rgba(246,241,232,0.7)]">
            Haute pétrologie. Objects formed over geological time, presented for
            the private collector.
          </p>
        </div>
        <div>
          <p className="eyebrow text-[var(--gold)]">Maison</p>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            <Link to="/heritage">Our Story</Link>
            <Link to="/collections">Collections</Link>
            <Link to="/salons">Salons</Link>
            <Link to="/credits">Image Credits</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow text-[var(--gold)]">Client Care</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[rgba(246,241,232,0.78)]">
            <span>Private Appointments</span>
            <span>Certificate of Authenticity</span>
            <span>Care of Specimens</span>
            <span>The Lithos Journal</span>
          </div>
        </div>
        <div>
          <p className="eyebrow text-[var(--gold)]">Correspondence</p>
          <p className="mt-4 text-sm leading-7 text-[rgba(246,241,232,0.7)]">
            The Maison does not collect personal details on this site. Private
            clients are received in salon, by appointment.
          </p>
        </div>
      </div>
      <div className="border-t border-[var(--line-light)] px-5 py-5 text-center text-[0.68rem] tracking-[0.16em] text-[rgba(246,241,232,0.62)] uppercase">
        © Lithos Paris · A parody art project. Not a real store.
      </div>
    </footer>
  )
}
