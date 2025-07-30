import getIdFromTitle from "@/utils/getIdFromTitle";

const getTabsElementsIdsFromTitle = (title) => {
  const titleFormated = getIdFromTitle(title)
  const buttonId = `${titleFormated}-tab`
  const contentId = `${titleFormated}-tabpannel`

  return {
    buttonId: `${titleFormated}-tab`,
    contentId: `${titleFormated}-tabpannel`,
  }
}

export default getTabsElementsIdsFromTitle