import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import GeorgianStyleDoors from "@/components/door-styles/georgian-doors/GeorgianStyleDoors";
import Row4 from "@/components/door-styles/georgian-doors/Row4";
import Row5 from "@/components/door-styles/georgian-doors/Row5";
import GeorgianStyleHighSecurityBackDoors from "@/components/door-styles/georgian-doors/GeorgianStyleHighSecurityBackDoors";
import Row7 from "@/components/door-styles/georgian-doors/Row7";
import Row8 from "@/components/door-styles/georgian-doors/Row8";
import GeorgianStyleInternalFrontDoorsFrom from "@/components/door-styles/georgian-doors/GeorgianStyleInternalFrontDoorsFrom";
import HowDoesGeorgianFrontDoorLook from "@/components/door-styles/georgian-doors/HowDoesGeorgianFrontDoorLook";
import MainFeaturesGeorgianStyleHomeEverything from "@/components/door-styles/georgian-doors/MainFeaturesGeorgianStyleHomeEverything";
import FurtherEnhanceGeorgianDoorBespokeIronmongery from "@/components/door-styles/georgian-doors/FurtherEnhanceGeorgianDoorBespokeIronmongery";
import HowCreatePerfectGeorgianFrontDoor from "@/components/door-styles/georgian-doors/HowCreatePerfectGeorgianFrontDoor";
import SturdyYetGorgeousReplicaInternalGeorgian from "@/components/door-styles/georgian-doors/SturdyYetGorgeousReplicaInternalGeorgian";
import GeorgianDoorGallery from "@/components/door-styles/georgian-doors/GeorgianDoorGallery";
import FrequentlyAskedQuestionsFaq from "@/components/door-styles/georgian-doors/FrequentlyAskedQuestionsFaq";
import LetsSecurePropertyTogether from "@/components/door-styles/georgian-doors/LetsSecurePropertyTogether";
import Intro from "@/components/door-styles/georgian-doors/Intro";
import SeoContent from "@/components/door-styles/georgian-doors/SeoContent";
import { Conclusion } from "@/components/seo-content/SeoBlocks";
import { DEFAULT_OG_IMAGE } from "../../../lib/seo";

export const metadata: Metadata = {
  title: "Georgian Style Front Doors | Bespoke Georgian Front Door",
  description:
    "Georgian front doors and Georgian style front door designs, made to measure with classic panels, high security and thermal efficiency. Request a quote.",
  alternates: {
    canonical: "https://secure-house.co.uk/door-styles/georgian-doors/",
  },
  openGraph: {
    title: "Georgian Style Front Doors | Bespoke Georgian Front Door",
    description: "Georgian front doors and Georgian style front door designs, made to measure with classic panels, high security and thermal efficiency. Request a quote.",
    url: "https://secure-house.co.uk/door-styles/georgian-doors/",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Georgian Style Front Doors | Bespoke Georgian Front Door",
    description: "Georgian front doors and Georgian style front door designs, made to measure with classic panels, high security and thermal efficiency. Request a quote.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function Page() {
  return (
    <div
      className="wp-singular page-template page-template-100-width page-template-100-width-php page page-id-7428 page-child parent-pageid-7297 wp-theme-Avada edd-js-none fusion-image-hovers fusion-pagination-sizing fusion-button_type-flat fusion-button_span-yes fusion-button_gradient-linear avada-image-rollover-circle-no avada-image-rollover-yes avada-image-rollover-direction-fade fusion-body ltr no-tablet-sticky-header no-mobile-sticky-header no-mobile-slidingbar fusion-disable-outline fusion-sub-menu-fade mobile-logo-pos-left layout-wide-mode avada-has-boxed-modal-shadow-none layout-scroll-offset-full avada-has-zero-margin-offset-top fusion-top-header menu-text-align-center mobile-menu-design-modern fusion-show-pagination-text fusion-header-layout-v6 avada-responsive avada-footer-fx-none avada-menu-highlight-style-bar fusion-search-form-classic fusion-main-menu-search-dropdown fusion-avatar-square avada-sticky-shrinkage avada-blog-layout-large avada-blog-archive-layout-large avada-header-shadow-no avada-menu-icon-position-left avada-has-mainmenu-dropdown-divider avada-has-header-100-width avada-has-mobile-menu-search avada-has-main-nav-search-icon avada-has-100-footer avada-has-titlebar-hide avada-header-border-color-full-transparent avada-social-full-transparent avada-has-pagination-padding avada-flyout-menu-direction-fade avada-ec-views-v1 awb-link-decoration"
      suppressHydrationWarning
    >
      <JsonLd path="/door-styles/georgian-doors/" />
      <link key="pl2" rel="stylesheet" href="/legacy-assets/uploads/fusion-styles/3978f22170001630860f0711fbc80184.min.css?ver=3.13.3" />
      <link key="pl3" rel="stylesheet" href="https://fonts.googleapis.com/css?family=Megrim" />
      <div
        id="boxed-wrapper"
      >
        <div
          className="fusion-wrapper"
          id="wrapper"
        >
          <main
            className="clearfix width-100"
            id="main"
          >
            <div
              className="fusion-row"
              style={{ maxWidth: '100%' } as unknown as React.CSSProperties}
            >
              <section
                className="full-width"
                id="content"
              >
                <div
                  className="post-7428 page type-page status-publish hentry"
                  id="post-7428"
                >
                  <div
                    className="post-content"
                  >
      <GeorgianStyleDoors />
      <Row4 />
      <Row5 />
      <Intro />
      <GeorgianStyleHighSecurityBackDoors />
      <Row7 />
      <Row8 />
      <GeorgianStyleInternalFrontDoorsFrom />
      <HowDoesGeorgianFrontDoorLook />
      <MainFeaturesGeorgianStyleHomeEverything />
      <FurtherEnhanceGeorgianDoorBespokeIronmongery />
      <HowCreatePerfectGeorgianFrontDoor />
      <SturdyYetGorgeousReplicaInternalGeorgian />
      <SeoContent />
      <GeorgianDoorGallery />
      <FrequentlyAskedQuestionsFaq />
      <Conclusion
        text="A Georgian front door should look right for the house and protect it for years. Secure House builds doors to your measurements, so you get the classic look with modern security. Request a quote to start."
        buttonLabel="Request a Quote"
      />
      <LetsSecurePropertyTogether />
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
