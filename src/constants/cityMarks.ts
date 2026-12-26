import type { SvgIconComponent } from "@mui/icons-material";
import ApartmentOutlined from "@mui/icons-material/ApartmentOutlined";
import CastleOutlined from "@mui/icons-material/CastleOutlined";
import ChurchOutlined from "@mui/icons-material/ChurchOutlined";
import ForestOutlined from "@mui/icons-material/ForestOutlined";
import GrassOutlined from "@mui/icons-material/GrassOutlined";
import LandscapeOutlined from "@mui/icons-material/LandscapeOutlined";
import LocalFloristOutlined from "@mui/icons-material/LocalFloristOutlined";
import MosqueOutlined from "@mui/icons-material/MosqueOutlined";
import ParkOutlined from "@mui/icons-material/ParkOutlined";
import SpaOutlined from "@mui/icons-material/SpaOutlined";
import WbSunnyOutlined from "@mui/icons-material/WbSunnyOutlined";

export const CITY_MARKS: Readonly<Record<string, SvgIconComponent>> = {
  bethlehem: ChurchOutlined,
  hebron: CastleOutlined,
  jenin: LocalFloristOutlined,
  jericho: WbSunnyOutlined,
  jerusalem: MosqueOutlined,
  nablus: LandscapeOutlined,
  qalqilya: ParkOutlined,
  ramallah: ApartmentOutlined,
  salfit: SpaOutlined,
  tubas: GrassOutlined,
  tulkarm: ForestOutlined,
};
