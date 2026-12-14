import React, { useState } from "react";
import Input from "../../components/ui/Input";
import { formatMoney, formatNum } from "../help/helper";
import { IoToggle } from "react-icons/io5";
import { PiToggleLeftFill } from "react-icons/pi";

const CoursePricingPage = () => {
  const [price,setPrice] = useState({
    amount:"",
    discount:"",
  });

  const prices = {
    id: "t1",
    amount: "4249.00",
    discount: "750.00",
    transaction_type: "TRAINER_EARNING",
    reference_id: "ORD-1042",
    description: "Aarav Sharma enrolled in React & Next.js Bootcamp",
    created_at: "2026-12-05T10:15:00Z",
  };

  const HandleChange =(e) => {
    setPrice(prev => ({...prev,[e.target.name]:e.target.value}))
  }
  const [toggle, setToggle] = useState(false);
  const OnToggleclick = () => {
    setToggle(!toggle);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="w-full card flex flex-col gap-4">
        <div>
          <p className="text-lg font-bold">Course price</p>
          <p className="text-sm text-gray-500">
            Set the price and an optional discount.
          </p>
        </div>
        <form action="" className="flex flex-col gap-2">
          <div>
            <Input
              id="currency"
              name="currency"
              label={"Currency"}
              value="NPR"
              disabled
              placeholder="NPR (Rs.)"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
            onChange={HandleChange}
              id="amount"
              name="amount"
              label={"Price"}
              placeholder="7999.0"
            />
            <Input
            onChange={HandleChange}
              id="discount"
              name="discount"
              label={"Discount amount"}
              placeholder="750.00"
            />
          </div>
        </form>
        <p className="text-sm text-gray-500">
          Leave the discount at 0 for no discount. Enter 0 as the price to make
          the course free.
        </p>
        <div className="flex flex-col gap-2 card bg-primary/15!">
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-500">Price</p>
              <p className="text-md font-semibold">Rs. {price.amount}</p>
            </div>
            <div className="flex justify-between items-center border-b border-gray-400">
              <p className="text-sm text-gray-500">Discount</p>
              <p className="text-md text-red-600 font-semibold">
                - Rs. {price.discount}
              </p>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-md font-extrabold">Learner pay</p>
              <p className="text-lg text-purple-600 font-bold">
                Rs. {Number(price.amount) - Number(price.discount)}
              </p>
            </div>
            <p className="text-sm text-gray-500">
              The final price is worked out by the server when you save.
            </p>
          </div>
        </div>
      </div>
      <div>
        <div className=" flex flex-col gap-2 w-full lg:w-[30rem] card">
          <div className="border-b border-gray-300 p-1">
            <p className="text-lg font-bold">Free videos</p>
          </div>
          <div>
            <p className="text-md font-extrabold">
              Make all videos free to watch
            </p>
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-400">
                Learner can watch every lesson video without buying the course.
              </p>
              <span className="cursor-pointer" onClick={OnToggleclick}>
                {toggle ? (
                  <IoToggle size={40} color="purple" />
                ) : (
                  <PiToggleLeftFill size={40} color="gray" />
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursePricingPage;
