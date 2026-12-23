import React, { useState } from "react";
import { IoToggle } from "react-icons/io5";
import { PiToggleLeftFill } from "react-icons/pi";
import { useOutletContext } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import api from "../../../api/api";

const PRICE_PATTERN = /^\d{1,8}(\.\d{1,2})?$/;

const CoursePricingPage = () => {
  const { courseData } = useOutletContext();
  const queryClient = useQueryClient();

  const [price, setPrice] = useState({
    amount: courseData?.price_detail?.amount ?? "",
    discount: courseData?.price_detail?.discount_amount ?? "",
  });
  const [toggle, setToggle] = useState(false);

  const updatePrice = useMutation({
    mutationFn: (priceDetail) =>
      api.patch(`/api/courses/${courseData.slug}/`, {
        price_detail: priceDetail,
      }),
    onSuccess: () => {
      toast.success("Course price updated.");
      queryClient.invalidateQueries({
        queryKey: ["Single-Course-Data", courseData.slug],
      });
      queryClient.invalidateQueries({ queryKey: ["trainer-courses"] });
    },
    onError: (error) => {
      toast.error(
          "Could not update course price.",
      );
    },
  });

  const HandleChange = (e) => {
    setPrice((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const OnToggleclick = () => {
    setToggle(!toggle);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = price.amount.trim();
    const discount = price.discount.trim();

    if (!amount) {
      toast.error("Price is required.");
      return;
    }
    if (!PRICE_PATTERN.test(amount)) {
      toast.error("Enter a valid price (up to 8 digits and 2 decimals).");
      return;
    }
    if (discount && !PRICE_PATTERN.test(discount)) {
      toast.error("Enter a valid discount (up to 8 digits and 2 decimals).");
      return;
    }
    if (discount && Number(discount) > Number(amount)) {
      toast.error("Discount cannot be greater than the price.");
      return;
    }

    updatePrice.mutate({
      amount,
      discount_amount: discount || "0.00",
    });
  };

  const amountValue = Number(price.amount) || 0;
  const discountValue = Number(price.discount) || 0;
  const finalAmount = Math.max(amountValue - discountValue, 0);

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="w-full card flex flex-col gap-4">
        <div>
          <p className="text-lg font-bold">Course price</p>
          <p className="text-sm text-gray-500">
            Set the price and an optional discount.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
              type="text"
              inputMode="decimal"
              value={price.amount}
              label={"Price"}
              placeholder="7999.0"
            />
            <Input
              onChange={HandleChange}
              id="discount"
              name="discount"
              type="text"
              inputMode="decimal"
              value={price.discount}
              label={"Discount amount"}
              placeholder="750.00"
            />
          </div>
          <p className="text-sm text-gray-500">
            Leave the discount at 0 for no discount. Enter 0 as the price to make
            the course free.
          </p>
          <div className="flex flex-col gap-2 card bg-primary/15!">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">Price</p>
                <p className="text-md font-semibold">Rs. {price.amount || "0"}</p>
              </div>
              <div className="flex justify-between items-center border-b border-gray-400">
                <p className="text-sm text-gray-500">Discount</p>
                <p className="text-md text-red-600 font-semibold">
                  - Rs. {price.discount || "0"}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-md font-extrabold">Learner pay</p>
                <p className="text-lg text-purple-600 font-bold">
                  Rs. {finalAmount}
                </p>
              </div>
              <p className="text-sm text-gray-500">
                The final price is worked out by the server when you save.
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <Button
              type="submit"
              btnType="primary"
              isLoading={updatePrice.isPending}
            >
              Save price
            </Button>
          </div>
        </form>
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
