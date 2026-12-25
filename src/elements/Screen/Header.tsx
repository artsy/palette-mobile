import { ChevronLeftIcon } from "@artsy/icons/native"
import { JSX, ReactNode } from "react"
import Animated, { useAnimatedStyle } from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { NAVBAR_HEIGHT, ZINDEX } from "./constants"
import { useTitleStyles } from "./hooks/useTitleStyles"
import { DEFAULT_HIT_SLOP, DEFAULT_ICON_SIZE } from "../../constants"
import { useScreenDimensions, useSpace } from "../../utils/hooks"
import { Flex, FlexProps } from "../Flex"
import { Text } from "../Text"
import { Touchable } from "../Touchable"

export interface HeaderProps {
  animated?: boolean
  hideLeftElements?: boolean
  hideRightElements?: boolean
  hideTitle?: boolean
  leftElements?: ReactNode
  onBack?: () => void
  rightElements?: ReactNode
  scrollY?: number
  title?: string | JSX.Element
  titleProps?: FlexProps
  titleShown?: boolean
  zIndex?: number
}

export const AnimatedHeader: React.FC<HeaderProps> = (props) => {
  return <Header animated={true} {...props} />
}

export const Header: React.FC<HeaderProps> = ({
  animated = false,
  hideLeftElements,
  hideRightElements,
  hideTitle,
  leftElements,
  onBack,
  rightElements,
  title,
  titleProps = {},
  zIndex = ZINDEX.header,
}) => {
  const { width } = useScreenDimensions()
  const { left, right } = useSafeAreaInsets()
  const space = useSpace()

  // Assumes small left and right elements, it protects from overflowing
  // but doesn't cover edge cases where right or left are bigger
  const centerMaxWidth = width - left - right - space(4) - DEFAULT_ICON_SIZE * 2

  return (
    <Flex
      height={NAVBAR_HEIGHT}
      flexDirection="row"
      pl={`${space(2) + left}px`}
      pr={`${space(2) + right}px`}
      zIndex={zIndex}
      backgroundColor="background"
      alignItems="center"
    >
      <Flex flex={1}>
        <Left leftElements={leftElements} onBack={onBack} hideLeftElements={hideLeftElements} />
      </Flex>

      <Flex maxWidth={centerMaxWidth} {...titleProps}>
        <Center animated={animated} title={title} hideTitle={hideTitle} />
      </Flex>

      <Flex flex={1} alignItems="flex-end">
        <Right rightElements={rightElements} hideRightElements={hideRightElements} />
      </Flex>
    </Flex>
  )
}

const Right: React.FC<{
  hideRightElements: HeaderProps["hideRightElements"]
  rightElements: React.ReactNode
}> = ({ hideRightElements, rightElements }) => {
  return <>{!hideRightElements && rightElements}</>
}

const Center: React.FC<{
  animated: boolean
  hideTitle: HeaderProps["hideTitle"]
  title: HeaderProps["title"]
}> = ({ animated, hideTitle, title }) => {
  const { display, opacity } = useTitleStyles()

  const style = useAnimatedStyle(() => {
    return {
      display: display.value,
      opacity: opacity.value,
    }
  })

  if (hideTitle) {
    return null
  }

  const titleTextElement = (
    <Text variant="sm-display" numberOfLines={1}>
      {title}
    </Text>
  )

  if (!animated) {
    return titleTextElement
  }

  return <Animated.View style={style}>{titleTextElement}</Animated.View>
}

const Left: React.FC<{
  hideLeftElements: HeaderProps["hideLeftElements"]
  leftElements: HeaderProps["leftElements"]
  onBack: HeaderProps["onBack"]
}> = ({ hideLeftElements, leftElements, onBack }) => {
  if (hideLeftElements) return null

  return (
    <>
      {leftElements || (
        <Touchable
          accessibilityRole="button"
          accessibilityLabel="Back"
          accessibilityHint="Navigates to the previous screen"
          onPress={onBack}
          underlayColor="transparent"
          hitSlop={DEFAULT_HIT_SLOP}
        >
          <ChevronLeftIcon fill="onBackgroundHigh" />
        </Touchable>
      )}
    </>
  )
}
