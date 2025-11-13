import CustomerNavbar from "../components/navbars/customerNavbar";
import AdminNavbar from "../components/navbars/adminNavbar";
import SellerNavbar from "../components/navbars/sellerNavbar";
import ViewUser from "./admin/view-users/page";

// temp landing page
// TODO: replace temporary components with customer landing page
// TODO: different navbars depending on the user type

// TODO: Landing page steps
// 1. use a 3 column grid
// 2. create a card component that takes in props (image src, product name, seller, price) and cart icon (static)
// 3. pass in props in another file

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
