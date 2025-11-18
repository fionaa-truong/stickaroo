export default function Checkout() {
  // temp hard coded products

  const cart_items = [
    {
      product_ID: 101,
      seller_id: 1,
      seller: "TechStore",
      item_price: 999.99,
      qty: 1,
      product_name: "sticker 1",
    },
    {
      product_ID: 102,
      seller_id: 1,
      seller: "TechStore",
      item_price: 29.99,
      qty: 2,
      product_name: "sticker 2",
    },
    {
      product_ID: 201,
      seller_id: 2,
      seller: "MobileHub",
      item_price: 699.99,
      qty: 1,
      product_name: "sticker 3",
    },
    {
      product_ID: 301,
      seller_id: 3,
      seller: "AudioWorld",
      item_price: 149.99,
      qty: 3,
      product_name: "sticker 4",
    },
    {
      product_ID: 401,
      seller_id: 1,
      seller: "TechStore",
      item_price: 449.99,
      qty: 2,
      product_name: "sticker 5",
    },
  ];

  return (
    <div>
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-5">
        {/* Left */}
        <div className="col-span-3 flex flex-col items-center justify-start gap-8 p-8 text-rose">
          {/* Shipping Info */}
          <div className="w-full max-w-lg">
            <h1 className="mb-4 text-2xl font-extrabold">
              Shipping Information
            </h1>

            <div className="grid grid-cols-2 gap-4">
              {/* First Name */}
              <div className="flex flex-col">
                <label className="text-lg text-rose">First Name</label>
                <input
                  className="text-md w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                  type="text"
                  name="first-name"
                />
              </div>

              {/* Last Name */}
              <div className="flex flex-col">
                <label className="text-lg text-rose">Last Name</label>
                <input
                  className="text-md w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                  type="text"
                  name="last-name"
                />
              </div>

              {/* Email */}
              <div className="col-span-2 flex flex-col">
                <label className="text-lg text-rose">Email</label>
                <input
                  className="text-md w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                  type="email"
                  name="email"
                />
              </div>

              {/* Address */}
              <div className="col-span-2 flex flex-col">
                <label className="text-lg text-rose">Address</label>
                <input
                  className="text-md w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                  type="text"
                  name="address"
                />
              </div>

              {/* Phone */}
              <div className="col-span-2 flex flex-col">
                <label className="text-lg text-rose">Phone Number</label>
                <input
                  className="text-md w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                  type="text"
                  name="phone"
                />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="w-full max-w-lg">
            <h1 className="mb-4 text-2xl font-extrabold">Payment</h1>

            <div className="grid grid-cols-2 gap-4">
              {/* Name on Card */}
              <div className="col-span-2 flex flex-col">
                <label className="text-lg text-rose">Name on Card</label>
                <input
                  className="text-md w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                  type="text"
                  name="name-card"
                />
              </div>

              {/* Card Number */}
              <div className="col-span-2 flex flex-col">
                <label className="text-lg text-rose">Card Number</label>
                <input
                  className="text-md w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                  type="text"
                  name="card-num"
                />
              </div>

              {/* Expiration Date */}
              <div className="flex flex-col">
                <label className="text-lg text-rose">Expiration (MM/YY)</label>
                <input
                  className="text-md w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                  type="text"
                  name="exp-date"
                />
              </div>

              {/* CVV */}
              <div className="flex flex-col">
                <label className="text-lg text-rose">Security Code</label>
                <input
                  className="text-md w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                  type="text"
                  name="security"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="col-span-2 flex flex-col items-center overflow-y-auto bg-lavender p-10 text-grape-jelly shadow-md shadow-grape-jelly">
          <div className="w-full max-w-md">
            <h1 className="text-center text-2xl font-semibold">Summary</h1>
            {/* List of items */}
            <div className="p-4">
              {cart_items.map((item) => (
                <div
                  key={item.product_ID}
                  className="grid grid-cols-2 grid-rows-2 py-2"
                >
                  <p className="col-span-1 justify-self-start text-lg">
                    {item.product_name}
                  </p>
                  <p className="col-span-1 justify-self-end">
                    $ {item.qty * item.item_price}
                  </p>

                  <p className="col-span-2 justify-self-start text-sm text-grape-jelly text-opacity-50">
                    {item.qty} - $ {item.item_price} each
                  </p>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="flex items-center">
              <div className="grid grid-cols-2 text-xl">
                <p className="flex justify-start">Total Order Amount: </p>
                <p className="flex justify-end">
                  $
                  {cart_items
                    .reduce((acc, item) => acc + item.item_price * item.qty, 0)
                    .toFixed(2)}
                </p>
              </div>
              <button className="rounded-lg bg-chewed-gum p-2 text-rose shadow-sm ring-1 ring-taffy">
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
