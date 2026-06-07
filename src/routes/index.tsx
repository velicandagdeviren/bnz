import { createFileRoute } from "@tanstack/react-router";
import HotelLanding from "@/components/hotel/HotelLanding";

export const Route = createFileRoute("/")({
  component: HotelLanding,
});
