import Image from "next/image";
import Link from "next/link";
import { campuses } from "@/lib/site-content";

export function HomeCampusDirectory() {
  return <div className="home-campus-directory" aria-label="ITHS campus locations">
    <div className="home-campus-directory-heading"><span>ITHS NETWORK</span><strong>Six places to study</strong><small>Find a campus and its university partner</small></div>
    <div className="home-campus-directory-list">
      {campuses.map(campus => <Link className="home-campus-directory-item" href={campus.href} key={campus.href}>
        <Image className="home-campus-directory-thumb" src={campus.image} alt="" width={44} height={44} />
        <span className="home-campus-directory-copy"><strong>{campus.title}</strong><small>{campus.location}</small><small className="home-campus-directory-partner">With {campus.partner}</small></span>
        <span className="home-campus-directory-arrow" aria-hidden="true">↗</span>
      </Link>)}
    </div>
  </div>;
}
