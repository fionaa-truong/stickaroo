export default function Checkout() {
  return (
    <div>
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        {/* Left */}
        <div className="flex flex-col items-center justify-start gap-8 p-8 text-rose">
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
        <div className="flex flex-col items-center justify-center bg-lavender p-10 text-grape-jelly">
          <div className="w-full max-w-md"></div>
        </div>
      </div>
    </div>
  );
}
