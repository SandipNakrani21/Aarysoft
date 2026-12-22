const pages = [["Services", "/services"], ["Solutions", "/solutions"], ["Industries", "/industries"], ["About", "/about"], ["Demonstrations", "/work"], ["Insights", "/insights"], ["Careers", "/careers"], ["Contact", "/contact"]];
const technology = ["React & Angular", ".NET & Node.js", "SQL Databases", "Azure & AWS", "Docker & CI/CD"];

/** Pure, build-rendered native directory; no React handlers. */
export function FooterDirectory() { return <>
        <nav aria-label="Company"><h2 className="text-xl font-semibold">Company</h2><ul className="mt-4 space-y-1">{pages.map(([name, href]) => <li key={href}><a className="home-link" href={href}>{name}</a></li>)}</ul></nav>
        <nav aria-label="Technologies"><h2 className="text-xl font-semibold">Technologies</h2><ul className="mt-4 space-y-1">{technology.map(name => <li key={name}><a className="home-link" href="/#technology">{name}</a></li>)}</ul></nav>
  </>; }
