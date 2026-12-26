import type { SvgIconComponent } from "@mui/icons-material";
import AccountBalanceOutlined from "@mui/icons-material/AccountBalanceOutlined";
import ApartmentOutlined from "@mui/icons-material/ApartmentOutlined";
import CastleOutlined from "@mui/icons-material/CastleOutlined";
import ChurchOutlined from "@mui/icons-material/ChurchOutlined";
import CottageOutlined from "@mui/icons-material/CottageOutlined";
import FortOutlined from "@mui/icons-material/FortOutlined";
import HolidayVillageOutlined from "@mui/icons-material/HolidayVillageOutlined";
import LocationCityOutlined from "@mui/icons-material/LocationCityOutlined";
import MosqueOutlined from "@mui/icons-material/MosqueOutlined";
import StorefrontOutlined from "@mui/icons-material/StorefrontOutlined";
import VillaOutlined from "@mui/icons-material/VillaOutlined";

export const CITY_MARKS: Readonly<Record<string, SvgIconComponent>> = {
  bethlehem: ChurchOutlined,
  hebron: CastleOutlined,
  jenin: LocationCityOutlined,
  jericho: FortOutlined,
  jerusalem: MosqueOutlined,
  nablus: StorefrontOutlined,
  qalqilya: HolidayVillageOutlined,
  ramallah: ApartmentOutlined,
  salfit: VillaOutlined,
  tubas: CottageOutlined,
  tulkarm: AccountBalanceOutlined,
};
