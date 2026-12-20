import { Reveal } from "../site/Motion";
import { clients } from "./officeGuide";
import "./homeClients.css";

export default function HomeClients() {
  return <section className="home-clients" id="clients" aria-labelledby="clients-title">
    <Reveal>
    <h2 id="clients-title">Our Clients</h2>
    <ul>
      {clients.map(({name, src, width, height}) => (
        <li key={src}><img src={src} alt={name+" logo"} width={width} height={height} loading="lazy" /></li>
      ))}
    </ul>
    </Reveal>
  </section>;
}
