import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { updateField } from "../../redux/FormSlice";

function AddressDetails() {
    const dispatch = useDispatch();

    const { form, errors } = useSelector(
        (state) => state.form
    );

    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [cities, setCities] = useState([]);

    const [loadingStates, setLoadingStates] = useState(false);
    const [loadingCities, setLoadingCities] = useState(false);

    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const response = await axios.get(
                    "https://countriesnow.space/api/v0.1/countries"
                );

                setCountries(response.data.data || []);
            } catch (error) {
                console.error(error);
            }
        };

        fetchCountries();
    }, []);

    useEffect(() => {
        if (!form.country) {
            setStates([]);
            return;
        }

        const fetchStates = async () => {
            setLoadingStates(true);

            try {
                const response = await axios.get(
                    `https://countriesnow.space/api/v0.1/countries/states/q?country=${encodeURIComponent(
                        form.country
                    )}`
                );

                setStates(
                    response.data.data?.states || []
                );
            } catch (error) {
                console.error(error);
                setStates([]);
            } finally {
                setLoadingStates(false);
            }
        };

        fetchStates();
    }, [form.country]);

    useEffect(() => {
        if (!form.country || !form.state) {
            setCities([]);
            return;
        }

        const fetchCities = async () => {
            setLoadingCities(true);

            try {
                const response = await axios.post(
                    "https://countriesnow.space/api/v0.1/countries/state/cities",
                    {
                        country: form.country,
                        state: form.state,
                    }
                );

                setCities(response.data.data || []);
            } catch (error) {
                console.error(error);
                setCities([]);
            } finally {
                setLoadingCities(false);
            }
        };

        fetchCities();
    }, [form.country, form.state]);

    const change = (e) => {
        dispatch(
            updateField({
                name: e.target.name,
                value: e.target.value,
            })
        );
    };

    const countryChange = (e) => {
        dispatch(
            updateField({
                name: "country",
                value: e.target.value,
            })
        );

        dispatch(
            updateField({
                name: "state",
                value: "",
            })
        );

        dispatch(
            updateField({
                name: "city",
                value: "",
            })
        );

        setStates([]);
        setCities([]);
    };

    const stateChange = (e) => {
        dispatch(
            updateField({
                name: "state",
                value: e.target.value,
            })
        );

        dispatch(
            updateField({
                name: "city",
                value: "",
            })
        );

        setCities([]);
    };

    return (
        <div className="max-h-125 w-full overflow-y-auto px-2">
            <div className="mx-auto flex w-full max-w-xl flex-col gap-5">

                <h2 className="text-2xl font-semibold text-gray-800">
                    Address Details
                </h2>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Country
                    </label>

                    <select
                        name="country"
                        value={form.country}
                        onChange={countryChange}
                        className="w-full rounded-md border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    >
                        <option value="">
                            Select Country
                        </option>

                        {countries.map((country) => (
                            <option
                                key={country.country}
                                value={country.country}
                            >
                                {country.country}
                            </option>
                        ))}
                    </select>

                    {errors.country && (
                        <p className="text-sm text-red-600">
                            {errors.country}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        State
                    </label>

                    <select
                        name="state"
                        value={form.state}
                        onChange={stateChange}
                        disabled={
                            !form.country ||
                            loadingStates
                        }
                        className="w-full rounded-md border border-gray-300 bg-white px-4 py-2.5 outline-none disabled:bg-gray-100 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    >
                        <option value="">
                            {loadingStates
                                ? "Loading states..."
                                : "Select State"}
                        </option>

                        {states.map((state) => (
                            <option
                                key={
                                    state.state_code ||
                                    state.name
                                }
                                value={state.name}
                            >
                                {state.name}
                            </option>
                        ))}
                    </select>

                    {errors.state && (
                        <p className="text-sm text-red-600">
                            {errors.state}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        City
                    </label>

                    <select
                        name="city"
                        value={form.city}
                        onChange={change}
                        disabled={
                            !form.state ||
                            loadingCities
                        }
                        className="w-full rounded-md border border-gray-300 bg-white px-4 py-2.5 outline-none disabled:bg-gray-100 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    >
                        <option value="">
                            {loadingCities
                                ? "Loading cities..."
                                : "Select City"}
                        </option>

                        {cities.map((city) => (
                            <option
                                key={city}
                                value={city}
                            >
                                {city}
                            </option>
                        ))}
                    </select>

                    {errors.city && (
                        <p className="text-sm text-red-600">
                            {errors.city}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Postcode
                    </label>

                    <input
                        name="postcode"
                        placeholder="Postcode"
                        value={form.postcode}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />

                    {errors.postcode && (
                        <p className="text-sm text-red-600">
                            {errors.postcode}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">
                        Address Line 1
                    </label>

                    <input
                        name="address1"
                        placeholder="Address Line 1"
                        value={form.address1}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                </div>

                <div className="flex flex-col gap-2 pb-4">
                    <label className="text-sm font-medium text-gray-700">
                        Address Line 2
                    </label>

                    <input
                        name="address2"
                        placeholder="Address Line 2"
                        value={form.address2}
                        onChange={change}
                        className="w-full rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                </div>

            </div>
        </div>
    );
}

export default AddressDetails;