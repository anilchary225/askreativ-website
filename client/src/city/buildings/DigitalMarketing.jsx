import BuildingShell from "../BuildingShell";
import building from "./DigitalMarketing.data";

export default function DigitalMarketing(props) {
  return <BuildingShell building={building} {...props} />;
}
