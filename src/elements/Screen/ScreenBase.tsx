import { useSafeAreaInsets } from "react-native-safe-area-context"
import { SafeAreaSides } from "./SafeAreaSides"
import { ScreenScrollContextProvider } from "./ScreenScrollContext"
import { Flex, FlexProps } from "../Flex"

export interface ScreenBaseProps extends FlexProps {
  children: React.ReactNode
  safeArea?: boolean
}

export const ScreenBase: React.FC<ScreenBaseProps> = ({
  children,
  safeArea = true,
  ...flexProps
}) => {
  const insets = useSafeAreaInsets()
  const Container = safeArea ? SafeAreaSides : Flex

  return (
    <ScreenScrollContextProvider>
      <Container
        flex={1}
        backgroundColor="background"
        mt={safeArea ? (insets.top as FlexProps["mt"]) : 0}
        {...flexProps}
      >
        {children}

        <SafeAreaCover safeArea />
        {!!safeArea && !!insets.left && (
          <SafeAreaSideCover left={-insets.left} width={insets.left} />
        )}
        {!!safeArea && !!insets.right && (
          <SafeAreaSideCover right={-insets.right} width={insets.right} />
        )}
      </Container>
    </ScreenScrollContextProvider>
  )
}

const SafeAreaCover: React.FC<{ safeArea: boolean }> = ({ safeArea }) => {
  const insets = useSafeAreaInsets()

  return (
    <Flex
      position="absolute"
      left={0}
      right={0}
      top={safeArea ? -insets.top : 0}
      height={insets.top}
      backgroundColor="background"
    />
  )
}

const SafeAreaSideCover: React.FC<FlexProps> = (props) => {
  const insets = useSafeAreaInsets()

  return (
    <Flex
      position="absolute"
      top={-insets.top}
      bottom={0}
      backgroundColor="background"
      {...props}
    />
  )
}
