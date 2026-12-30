import officeImage from "@/public/progo-office.png";
import driverImage from "@/public/ecosystem-driver.png";
import dispatcherImage from "@/public/ecosystem-dispatcher.png";

export const products = [
  { id: "web", name: "ProGo Web", image: officeImage.src, crop: "object-[center_44%]" },
  { id: "driver", name: "ProGo Driver", image: driverImage.src, crop: "object-top" },
  { id: "dispatcher", name: "ProGo Dispatcher", image: dispatcherImage.src, crop: "object-top" },
] as const;
