import BuildingShell from "../BuildingShell";
import building from "./ErpSystems.data";

export default function ErpSystems(props) {
  return <BuildingShell building={building} {...props} />;
}
