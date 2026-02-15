import { useState, useEffect } from "react";
import { SocialItem } from "../types/interfaces";
import { SocialTypeEnum } from "../enums/social.ts";
import {
  faFacebook,
  faInstagram,
  faLinkedinIn,
  faTiktok,
  faYoutube,
  faBehance,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { API_BASE_URL } from "../config/apiConfig";
import SendEmailDialog from "../components/SendEmailDialog";

export default function SocialInfoFooter() {
  const [socialList, setSocialList] = useState<SocialItem[]>();

  const useSocialList = () => true;
  useEffect(() => {
    populateSocials();
    useSocialList();
  }, []);

  const businessDescriptionArr =
    socialList?.filter((socialItem) => {
      return socialItem.typeId == SocialTypeEnum.BUSINESS_DESCRIPTION;
    }) || [];

  const email =
    socialList?.filter((socialItem) => {
      return socialItem.typeId == SocialTypeEnum.EMAIL;
    }) || [];

  const phoneNumber =
    socialList?.filter((socialItem) => {
      return socialItem.typeId == SocialTypeEnum.PHONE;
    }) || [];

  const addressEntry =
    socialList?.filter((socialItem) => {
      return socialItem.typeId == SocialTypeEnum.ADDRESS;
    }) || [];

  const socialMediaEnties =
    socialList?.filter((socialItem) =>
      [
        SocialTypeEnum.FACEBOOK,
        SocialTypeEnum.INSTAGRAM,
        SocialTypeEnum.YOUTUBE,
        SocialTypeEnum.LINKEDIN,
        SocialTypeEnum.TIKTOK,
        SocialTypeEnum.BEHANCE,
      ].includes(socialItem.typeId),
    ) || [];

  function MapAnchorContent(typeId: number) {
    switch (typeId) {
      case SocialTypeEnum.FACEBOOK:
        return <FontAwesomeIcon icon={faFacebook} />;
      case SocialTypeEnum.INSTAGRAM:
        return <FontAwesomeIcon icon={faInstagram} />;
      case SocialTypeEnum.YOUTUBE:
        return <FontAwesomeIcon icon={faYoutube} />;
      case SocialTypeEnum.LINKEDIN:
        return <FontAwesomeIcon icon={faLinkedinIn} />;
      case SocialTypeEnum.TIKTOK:
        return <FontAwesomeIcon icon={faTiktok} />;
      case SocialTypeEnum.BEHANCE:
        return <FontAwesomeIcon icon={faBehance} />;
    }
    return "";
  }

  return (
    <div className="whole-screen building-shift footer-social">
      <div
        className={`footer-social-column ${businessDescriptionArr.length === 0 ? "hidden" : ""}`}
      >
        <h3>Atelier Vladimirov</h3>
        {businessDescriptionArr?.map((x, index) => (
          <p key={`business-desc-${x.typeId || index}`}>{x.address}</p>
        ))}
      </div>
      <div
        className={`footer-social-column ${
          addressEntry.length === 0 &&
          email.length === 0 &&
          phoneNumber.length === 0
            ? "hidden"
            : ""
        }`}
      >
        <h3>Контакти / За Студиото</h3>
        <div className="contact-row">
          <label className="contact-label">Адрес: </label>
          <div className="contact-value">
            {addressEntry?.map((x, index) => (
              <>
                <p key={`address-${x.typeId || index}`}>
                  {x.address
                    .split(/(ОФИС\s+\S+)/g)
                    .map((part, i) =>
                      /(ОФИС\s+\S+)/.test(part) ? (
                        <strong key={i}>{part}</strong>
                      ) : (
                        <>{part}</>
                      ),
                    )}
                </p>
                <hr />
              </>
            ))}
          </div>
        </div>
        <div className="contact-row">
          <label className="contact-label">Телефон: </label>
          <div className="contact-value">
            {phoneNumber?.map((x, index) => (
              <p key={`phone-${x.typeId || index}`}>{x.address}</p>
            ))}
          </div>
        </div>

        <div className="contact-row">
          <label className="contact-label">Имейл: </label>
          <div className="contact-value">
            {email?.map((x, index) => (
              <p key={`email-${x.typeId || index}`}>{x.address}</p>
            ))}
          </div>
        </div>

        <div className="contact-row"></div>
      </div>
      <div
        className={`footer-social-column ${socialMediaEnties.length === -1 ? "hidden" : ""}`}
      >
        <h3>Свържете се с нас</h3>
        <div className="footer-social-links">
          <SendEmailDialog dialogTitle="Изпрати имейл до Atelier Vladimirov" />
          {socialMediaEnties?.map((x, index) => (
            <a
              key={`social-${x.typeId}-${x.typeId || index}`}
              href={x.address}
              target="_blank"
            >
              {MapAnchorContent(x.typeId)}
            </a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Atelier Vladimirov. Всички права
          запазени.
        </p>
      </div>
    </div>
  );

  async function populateSocials() {
    try {
      const response = await fetch(`${API_BASE_URL}/misc/social/list`, {
        method: "POST",
      });
      if (response.ok) {
        const data = await response.json();
        setSocialList(data);
      }
    } catch (error) {
      console.error("Error loading social info:", error);
    }
  }
}
