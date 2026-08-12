const styles = {
  boxWidth: "max-w-[1440px] w-full mx-auto",
  heading2: "font-display font-medium text-white md:text-[64px] sm:text-[50px] text-[40px] md:leading-[1.02] leading-[1.06] tracking-[-0.055em] text-balance",
  paragraph: "font-sans font-normal text-muted text-[17px] leading-[1.75]",
  flexCenter: "flex justify-center items-center",
  flexStart: "flex justify-center items-start",
  paddingX: "lg:px-12 sm:px-8 px-5",
  paddingY: "md:py-28 sm:py-20 py-16",
  padding: "md:px-12 sm:px-8 px-6 md:py-14 py-10",
  marginX: "lg:mx-12 sm:mx-8 mx-5",
  marginY: "md:my-24 my-16",
}

export const layout = {
  section: `grid md:grid-cols-2 grid-cols-1 md:gap-20 gap-12 items-center ${styles.paddingY}`,
  sectionReverse: `grid md:grid-cols-2 grid-cols-1 md:gap-20 gap-12 items-center ${styles.paddingY}`,
  sectionImgReverse: "md:order-1 order-2 relative min-w-0",
  sectionImg: "relative min-w-0",
  sectionInfo: "flex items-start flex-col min-w-0",
}

export default styles
