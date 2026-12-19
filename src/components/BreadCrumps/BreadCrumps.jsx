import React from 'react'
import { useLocation,Link } from 'react-router-dom'


const BreadCrumps = () => {
    const location = useLocation()
    const pathnames = location.pathname.split("/").filter(Boolean)

  return (
     <nav className='container max-sm:px-4 px-4 xl:px-0' aria-label="Breadcrumb">
      <ol  style={{ display: "flex", listStyle: "none", gap: "8px", padding: 0 }}>
        <li>
          <Link to="/">Home</Link>
        </li>
        {pathnames.map((segment, index) => {
          const to = `/${pathnames.slice(0, index + 1).join("/")}`;
          const isLast = index === pathnames.length - 1;
          const label = segment.charAt(0).toUpperCase() + segment.slice(1);

          return (
            <li key={to} style={{ display: "flex", gap: "8px" }}>
              <span aria-hidden="true">/</span>
              {isLast ? (
                <span aria-current="page">{label}</span>
              ) : (
                <Link to={to}>{label}</Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
   
  )
}

export default BreadCrumps