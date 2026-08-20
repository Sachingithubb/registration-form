import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useDispatch, useSelector } from "react-redux";
import { setStep, setErrors } from "./redux/FormSlice";
import PersonalDetails from "./components/Form/PersonalDetails";
import AddressDetails from "./components/Form/AddressDetails";
import EmploymentDetails from "./components/Form/EmploymentDeatils";
import ReviewSubmit from "./components/Form/ReviewSubmit";

function App() {
  const swiper = useRef(null);

  const dispatch = useDispatch();

  const { step, form } = useSelector(
    (state) => state.form
  );

  const validate = () => {
    const errors = {};

    if (step === 0) {
      if (
        !form.firstName ||
        form.firstName.length < 3
      ) {
        errors.firstName =
          "First name must have 3 characters";
      }

      if (
        !form.lastName ||
        form.lastName.length < 3
      ) {
        errors.lastName =
          "Last name must have 3 characters";
      }

      if (
        !form.email ||
        !form.email.includes("@")
      ) {
        errors.email = "Invalid email";
      }

      if (
        form.email !== form.confirmEmail
      ) {
        errors.confirmEmail =
          "Emails do not match";
      }

      if (!form.phone) {
        errors.phone = "Phone is required";
      }

      if (!form.dob) {
        errors.dob =
          "Date of birth is required";
      }
    }

    if (step === 1) {
      if (!form.country)
        errors.country = "Required";

      if (!form.state)
        errors.state = "Required";

      if (!form.city)
        errors.city = "Required";

      if (!form.postcode)
        errors.postcode = "Required";

      if (
        form.postcode &&
        !/^\d+$/.test(form.postcode)
      ) {
        errors.postcode = "Must be numeric";
      }
    }

    if (step === 2) {
      if (!form.employmentType)
        errors.employmentType = "Required";

      if (!form.companyName)
        errors.companyName = "Required";

      if (!form.designation)
        errors.designation = "Required";

      if (!form.salary)
        errors.salary = "Required";

      if (!form.startDate)
        errors.startDate = "Required";

      if (
        form.employmentType === "Contract" &&
        !form.contractEndDate
      ) {
        errors.contractEndDate = "Required";
      }

      if (
        form.employmentType ===
        "Self Employed" &&
        !form.businessName
      ) {
        errors.businessName = "Required";
      }

      if (
        form.employmentType ===
        "Self Employed" &&
        !form.businessRegistrationNumber
      ) {
        errors.businessRegistrationNumber =
          "Required";
      }
    }

    dispatch(setErrors(errors));

    return Object.keys(errors).length === 0;
  };

  const next = () => {
    if (!validate()) return;

    swiper.current.slideNext();
  };

  const previous = () => {
    swiper.current.slidePrev();
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto w-full max-w-2xl rounded-xl bg-white p-6 shadow-md sm:p-8">

        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
            Registration Form
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Step {step + 1} of 4
          </p>
        </div>

        <div className="mb-6 flex gap-2">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className={`h-1.5 flex-1 rounded-full ${item <= step
                  ? "bg-blue-600"
                  : "bg-gray-200"
                }`}
            />
          ))}
        </div>

        <Swiper
          allowTouchMove={false}
          autoHeight
          className="w-full"
          onSwiper={(s) => {
            swiper.current = s;
          }}
          onSlideChange={(s) => {
            dispatch(setStep(s.activeIndex));
          }}
        >
          <SwiperSlide>
            <PersonalDetails />
          </SwiperSlide>

          <SwiperSlide>
            <AddressDetails />
          </SwiperSlide>

          <SwiperSlide>
            <EmploymentDetails />
          </SwiperSlide>

          <SwiperSlide>
            <ReviewSubmit />
          </SwiperSlide>
        </Swiper>

        <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-5">

          {step > 0 ? (
            <button
              type="button"
              onClick={previous}
              className="rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Previous
            </button>
          ) : (
            <div />
          )}

          {step < 3 && (
            <button
              type="button"
              onClick={next}
              className="rounded-md bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Next
            </button>
          )}

          {step === 3 && (
            <button
              type="button"
              className="rounded-md bg-green-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-green-700"
            >
              Submit
            </button>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;