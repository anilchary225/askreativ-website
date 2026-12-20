import BuildingShell from "../BuildingShell";
import building from "./AiAutomation.data";

export default function AiAutomation(props) {
  return <BuildingShell building={building} {...props} />;
}
