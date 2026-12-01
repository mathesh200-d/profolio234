import portrait from "@/assets/portfolio/mathesh-portrait.jpg.asset.json";
import resume from "@/assets/portfolio/mathesh-resume.pdf.asset.json";
import internship from "@/assets/portfolio/internship-kampilation.jpg.asset.json";
import eventSrmAward from "@/assets/portfolio/event-srm-award.jpg.asset.json";
import eventQevra from "@/assets/portfolio/event-qevra.jpg.asset.json";
import eventCeremony from "@/assets/portfolio/event-ceremony.jpg.asset.json";
import eventConference from "@/assets/portfolio/event-conference.jpg.asset.json";
import apolloDca from "@/assets/portfolio/apollo-dca-certificate.jpg.asset.json";
import apolloPerformance from "@/assets/portfolio/apollo-performance-certificate.jpg.asset.json";
import microsoft1 from "@/assets/portfolio/microsoft-certificate-1.jpg.asset.json";
import microsoft2 from "@/assets/portfolio/microsoft-certificate-2.jpg.asset.json";
import microsoft3 from "@/assets/portfolio/microsoft-certificate-3.jpg.asset.json";
import microsoft4 from "@/assets/portfolio/microsoft-certificate-4.jpg.asset.json";
import microsoft5 from "@/assets/portfolio/microsoft-certificate-5.jpg.asset.json";
import microsoft6 from "@/assets/portfolio/microsoft-certificate-6.jpg.asset.json";
import microsoft7 from "@/assets/portfolio/microsoft-certificate-7.jpg.asset.json";
import microsoft8 from "@/assets/portfolio/microsoft-certificate-8.jpg.asset.json";
import awsImage from "@/assets/portfolio/aws-certificate.jpg.asset.json";
import ibmImage from "@/assets/portfolio/ibm-certificate.jpg.asset.json";
import cybraryOrientation from "@/assets/portfolio/cybrary-orientation.jpg.asset.json";
import cybraryCareers from "@/assets/portfolio/cybrary-careers.jpg.asset.json";
import tataImage from "@/assets/portfolio/tata-forage-certificate.jpg.asset.json";
import microsoftPdf from "@/assets/portfolio/microsoft-certificates.pdf.asset.json";
import awsPdf from "@/assets/portfolio/aws-certificate.pdf.asset.json";
import ibmPdf from "@/assets/portfolio/ibm-certificate.pdf.asset.json";
import cybraryPdf from "@/assets/portfolio/cybrary-certificates.pdf.asset.json";
import tataPdf from "@/assets/portfolio/tata-forage-certificate.pdf.asset.json";

export const portfolioAssets = {
  portrait: portrait.url,
  resume: resume.url,
  internship: internship.url,
  eventPhotos: [
    { id: "srm-award", src: eventSrmAward.url },
    { id: "qevra-event", src: eventQevra.url },
    { id: "award-ceremony", src: eventCeremony.url },
    { id: "conference", src: eventConference.url },
  ],
  certificates: {
    apolloDca: apolloDca.url,
    apolloPerformance: apolloPerformance.url,
    microsoft: [
      microsoft1.url,
      microsoft2.url,
      microsoft3.url,
      microsoft4.url,
      microsoft5.url,
      microsoft6.url,
      microsoft7.url,
      microsoft8.url,
    ],
    aws: awsImage.url,
    ibm: ibmImage.url,
    cybraryOrientation: cybraryOrientation.url,
    cybraryCareers: cybraryCareers.url,
    tata: tataImage.url,
  },
  certificatePdfs: {
    microsoft: microsoftPdf.url,
    aws: awsPdf.url,
    ibm: ibmPdf.url,
    cybrary: cybraryPdf.url,
    tata: tataPdf.url,
  },
};
