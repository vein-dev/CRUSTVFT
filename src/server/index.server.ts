import { initAdminService } from "./features/admin/adminService";
import { initEarthquakeService } from "./features/earthquake/earthquakeService";

initAdminService();
initEarthquakeService();
print("CRUSTVFT server ready with volcanic seismicity system");
