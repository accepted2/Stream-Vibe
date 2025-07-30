import './Collection.scss'
import classNames from 'classnames'
import Tabs from "@/components/Tabs";
import collectionGroups from "./collectionGroups";
import Section from "@/layouts/Section";
import SliderNavigation from "@/components/Slider/components/SliderNavigation";
import Slider from "@/components/Slider";
import CategoryCard from "@/components/CategoryCard";
import getIdFromTitle from "@/utils/getIdFromTitle";
import MovieCard from "@/components/MovieCard";

const Collection = (props) => {
  const {
    className,
  } = props

  return (
    <Tabs
      className="collections container"
      title='collections'
      isEnableOnlyOnMobile
      items={collectionGroups.map((collectionGroup) => (
        {
          isActive: collectionGroup.isActive,
          title: collectionGroup.title,
          children: (
            <div className="collections__group">
              <p className="collections__title hidden-mobile">
                {collectionGroup.title}
              </p>
              {collectionGroup.items.map((collectionItem, index) => {
                const {
                  title,
                  categoryItems,
                  movieItems,
                  sliderParams,
                } = collectionItem

                const titleFormated = `${getIdFromTitle(collectionGroup.title)}-${getIdFromTitle(title)}`
                const titleId = `${titleFormated}-title`
                const sliderNavigationId = `${titleFormated}-slider-navigation`

                return (
                  <Section
                    className="collections__section"
                    title={title}
                    titleId={titleId}
                    actions={(
                      <SliderNavigation
                        id={sliderNavigationId}
                        mode="tile"
                      />
                    )}
                    isActionHiddenOnMobile
                    key={index}
                  >
                    <Slider
                      sliderParams={sliderParams}
                      navigationTargetElementId={sliderNavigationId}
                      isBeyondTheViewportOnMobileS
                    >
                      {categoryItems?.map((categoryItem, index) => (
                        <CategoryCard{...categoryItem} key={index} />
                      )) ?? movieItems?.map((movieItem, index) => (
                        <MovieCard{...movieItem} key={index} />
                      ))}
                    </Slider>
                  </Section>
                )
              })}
            </div>
          )
        }
      ))}

    />
  )
}

export default Collection