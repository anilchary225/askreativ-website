import BuildingShell from "../BuildingShell";
import building from "./BrandingDesign.data";

export default function BrandingDesign(props) {
  return <BuildingShell building={building} {...props} />;
}
