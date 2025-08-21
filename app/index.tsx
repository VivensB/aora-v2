import CustomButton from "@/components/CustomButton";
import { images } from "@/constants";
import { useGlobalContext } from "@/context/GlobalProvider";
import { Redirect, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const { isLoading, isLoggedIn } = useGlobalContext();
  if (!isLoading && isLoggedIn) return <Redirect href="/home" />;
  
  return (
    <SafeAreaView className="bg-primary h-full">
      <ScrollView contentContainerStyle={{ paddingBottom: 10 }}>
        <View className="min-h-[90vh] w-full justify-center items-center px-4">
          <Image
            source={images.logo}
            className="w-[130px] h-[84px]"
            resizeMode="contain"
          />
          <Image
            source={images.cards}
            className="max-w-[380px] w-full h-[300px]"
            resizeMode="contain"
          />
          <View className="relative mt-5">
            <Text className="text-3xl text-white font-bold !font-pblack text-center">
              Discover Endless Possibilities with{" "}
              <Text className="text-secondary-200">Aora</Text>
            </Text>

            <Image
              source={images.path}
              className="w-[136px] h-[15px] absolute -bottom-2 right-16"
              resizeMode="contain"
            />
          </View>
          <Text className="text-sm !font-pregular text-gray-100 mt-7 text-center">
            Where creativiy meets innovation: embark on a journey of limitless
            exploration with Aora.
          </Text>

          <Text className="text-sm !font-pregular text-gray-100 mt-7 text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero
            doloribus deleniti beatae sunt placeat aliquid eos reiciendis
            corrupti ducimus laudantium eum enim porro, necessitatibus non
            eligendi? Optio nobis recusandae perferendis.
          </Text>

          <CustomButton
            title="Get Started"
            handlePress={() => {
              router.push("/sign-up");
            }}
            containerStyles="w-full mt-7"
          />

          <CustomButton
            title="Continue with Email"
            handlePress={() => {
              router.push("/sign-in");
            }}
            containerStyles="w-full mt-7"
          />
        </View>
      </ScrollView>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}
