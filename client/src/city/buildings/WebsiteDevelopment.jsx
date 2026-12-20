import BuildingShell from "../BuildingShell";
import building from "./WebsiteDevelopment.data";

export default function WebsiteDevelopment(props) {
  return <BuildingShell building={building} {...props} />;
}
