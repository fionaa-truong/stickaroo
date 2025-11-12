import CustomerNavbar from "../components/navbars/customerNavbar";
import AdminNavbar from "../components/navbars/adminNavbar";
import SellerNavbar from "../components/navbars/sellerNavbar";
import ViewUser from "./view-users/page";

// temp landing page
// TODO: replace temporary components with customer landing page
// TODO: different navbars depending on the user type
export default function Home() {
  return (
    <div className="flex flex-col">
      <CustomerNavbar />
      {/* <AdminNavbar />
      <SellerNavbar /> */}
      <ViewUser />
    </div>
  );
}
