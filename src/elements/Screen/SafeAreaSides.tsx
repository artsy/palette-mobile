import { useContext, useMemo } from "react"
import { SafeAreaInsetsContext, useSafeAreaInsets } from "react-native-safe-area-context"
import { ScreenDimensionsContext } from "../../utils/hooks/useScreenDimensions"
import { Flex, FlexProps } from "../Flex"

/**
 * Keeps its children clear of the left and right safe areas.
 *
 * Everything inside sees left and right insets of 0, and `useScreenDimensions().width` is the
 * width that is left, so the sides are never accounted for twice.
 */
export const SafeAreaSides: React.FC<FlexProps> = ({ children, ...flexProps }) => {
  const insets = useSafeAreaInsets()
  const dimensions = useContext(ScreenDimensionsContext)
  const { left, right } = insets

  const innerInsets = useMemo(() => ({ ...insets, left: 0, right: 0 }), [insets])
  const innerDimensions = useMemo(
    () =>
      dimensions && {
        ...dimensions,
        width: dimensions.width - left - right,
        safeAreaInsets: innerInsets,
      },
    [dimensions, innerInsets, left, right]
  )

  return (
    <Flex flex={1} ml={`${left}px`} mr={`${right}px`} {...flexProps}>
      <SafeAreaInsetsContext.Provider value={innerInsets}>
        <ScreenDimensionsContext.Provider value={innerDimensions}>
          {children}
        </ScreenDimensionsContext.Provider>
      </SafeAreaInsetsContext.Provider>
    </Flex>
  )
}
