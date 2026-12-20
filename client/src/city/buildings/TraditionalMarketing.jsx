import BuildingShell from "../BuildingShell";
import building from "./TraditionalMarketing.data";

export default function TraditionalMarketing(props) {
  return <BuildingShell building={building} {...props} />;
}
