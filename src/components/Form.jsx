import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from 'react-router-dom';
import { adminEmail } from "../utils/email"; 
import axios from "axios";

function Form({ theme }) {
  const { t, i18n } = useTranslation("form");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm(
  );
  const [selectedContactMethod, setSelectedContactMethod] = useState("Email");
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    // add a string wheater a person has give the name or not
    if (data.name === "") {
      data.name = "Die Person hat leider keinen Vornamen angegeben";
    } else {
      data.name = "Du wurdest von " + `${data.name}` + " um Hilfe gebeten";
    }

    // change the string for email or phone
    if(data.contactMethod == "Email"){
      data.contactMethod = "Hier ist die Email-Adresse zum Antworten: " + `${data.email}`;
    } else {
      data.contactMethod = "Hier ist die Telefonnummer zum Antworten: " + `${data.phone}`;
    }

    try {
      const response = await axios.post(
        "http://127.0.0.1:3000/send-email",
        {
          subject: `Kontaktanfrage zu Thema: ${data.topic}`,
          message: `Thema: ${data.topic} \n${data.name} \n\nNachricht:\n${data.message}\n\n${data.contactMethod}`,
          language: i18n.language,
          topic: t(`topics.${theme}`, { ns: 'common', lng: 'de' })
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // Erfolgreich
      if (response.status === 200) {
        console.log("Email sent successfully");
        navigate('/confirmation');
      }

    } catch (error) {
      if (
        error.response?.status === 400 &&
        error.response?.data?.message === "We do not support your language"
      ) {
        setError("root", {
          message: t("errors.noLanguageSupport")
        });
      } else {
        setError("root", {
		message: t("errors.notSupport, ${error.response.status}", { email: adminEmail })
        });
      }
    }


  };

  return (
    <section className="bg-white white:bg-gray-900">
      <div className="font-sans py-8 lg:py-16 px-4 mx-auto max-w-screen-md">
        <h2 className="mb-4 font-semibold text-4xl tracking-tight font-extrabold text-center bg-white text-blue-900 white:text-dark">
	  {t("title")}
        </h2>
        <p className="mb-8 lg:mb-16 text-center text-black sm:text-xl">
          {t("text")}
        </p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div>
            <label className="block font-semibold mb-2 text-sm font-medium bg-white text-blue-900 white:text-dark">
              {t("label.topic")}
            </label>
            <input
              {...register("topic")}
              type="text"
              id="topic"
              className="block p-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 shadow-sm focus:ring-primary-500 focus:border-primary-500 white:bg-gray-700 white:border-gray-600 dark:placeholder-gray-400 dark:text-dark dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light"
              placeholder={t("placeholder.topic")}
              value={t( (`topics.${theme}`), {ns:'common'})}
              required
            />
          </div>
          <div>
              <label className="block font-semibold mb-2 text-sm font-medium bg-white text-blue-900 white:text-dark">
                {t("label.name")}
              </label>
              <input
                {...register("name")}
                id="contactMethod"
                className="block p-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 shadow-sm focus:ring-primary-500 focus:border-primary-500 white:bg-gray-700 white:border-gray-600 dark:placeholder-gray-400 dark:text-dark dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light"
              />
            </div>

          <label className="block font-semibold mb-2 text-sm font-medium bg-white text-blue-900 white:text-dark">
            {t("label.contactMethod")}
          </label>
          <select
            id="countries"
            className="bg-gray-50 font-semibold border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 white:bg-gray-700 white:border-gray-600 dark:placeholder-gray-400 white:text-dark dark:focus:ring-blue-500 dark:focus:border-blue-500"
            value={selectedContactMethod}
            {...register("contactMethod")}
            onChange={(e) => setSelectedContactMethod(e.target.value)}
          >
            <option value="Anruf">{t("contact.call")}</option>
            <option value="Email">{t("contact.email")}</option>
          </select>
          { selectedContactMethod === "Anruf" ? (
            <div>
              <label className="block font-semibold mb-2 text-sm font-medium bg-white text-blue-900 white:text-dark">
                {t("label.phone")}
              </label>
              <input
                {...register("phone", {
                  required: t("errors.required")
                })}
                type="tel"
                id="contactMethod"
                className="block p-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 shadow-sm focus:ring-primary-500 focus:border-primary-500 white:bg-gray-700 white:border-gray-600 dark:placeholder-gray-400 dark:text-dark dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light"
                placeholder={t("placeholder.phone")}
              />
              { errors.phone && (<p className="text-red-500">{errors.phone.message}</p>) }
            </div>
          ) : (
            <div>
              <label className="block font-semibold mb-2 text-sm font-medium bg-white text-blue-900 white:text-dark">
                {t("contact.email")}
              </label>
              <input
                {...register("email",{
                  required: t("errors.required"),
                  pattern: {
                    value: /.+@.+/,
                    message: t("errors.email")
                  }
                })}
                id="contactMethod"
                className="block p-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 shadow-sm focus:ring-primary-500 focus:border-primary-500 white:bg-gray-700 white:border-gray-600 dark:placeholder-gray-400 dark:text-dark dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light"
                placeholder={t("placeholder.email")}
              />
              { errors.email && (<p className="text-red-500">{errors.email.message}</p>) }
            </div>
          )}
          <div className="sm:col-span-2">
            <label className="block font-semibold mb-2 text-sm font-medium bg-white text-blue-900 white:text-dark">
              {t("label.message")}
            </label>
            <textarea
              {...register("message", {
                  required: t("errors.required"),
                  minLength: {
                    value: 30,
                    message: t("errors.messageLength")
                  }
              })}
              id="message"
              rows="6"
              className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg shadow-sm border border-gray-300 focus:ring-primary-500 focus:border-primary-500 white:bg-gray-700 white:border-gray-600 dark:placeholder-gray-400 dark:text-dark dark:focus:ring-primary-500 dark:focus:border-primary-500"
              placeholder={t("placeholder.message")}
            />
            { errors.message && (<p className="text-red-500">{errors.message.message}</p>) }
          </div>
          <button
            disabled={isSubmitting}
            type="submit"
            className="bg-lime-400 py-3 px-5 text-sm font-medium text-center text-dark rounded-lg bg-primary-700 sm:w-fit hover:bg-primary-800 focus:ring-4 focus:outline-none focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
          >
            {t("sendButton")}
          </button>
          { errors.root && (<p className="text-red-500">{errors.root.message}</p>) }
        </form>
      </div>
    </section>
  );
}
export default Form;
