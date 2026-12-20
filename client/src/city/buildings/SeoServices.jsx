import BuildingShell from "../BuildingShell";
import building from "./SeoServices.data";

export default function SeoServices(props) {
  return <BuildingShell building={building} {...props} />;
}
