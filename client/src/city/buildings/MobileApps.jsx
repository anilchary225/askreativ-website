import BuildingShell from "../BuildingShell";
import building from "./MobileApps.data";

export default function MobileApps(props) {
  return <BuildingShell building={building} {...props} />;
}
