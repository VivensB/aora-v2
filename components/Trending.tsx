import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  ListRenderItemInfo,
  TouchableOpacity,
  View,
  ViewToken,
} from "react-native";
import * as Animatable from "react-native-animatable";
import { icons } from "../constants";

import { ResizeMode, Video } from "expo-av";

type Post = {
  $id: string;
  video: string;
  thumbnail: string;
  // add other fields if needed
};

type TrendingItemProps = {
  activeItemId: string | null;
  item: Post;
};

const zoomIn: Animatable.CustomAnimation = {
  from: { transform: [{ scale: 0.8 }] },
  to: { transform: [{ scale: 1 }] },
};

const zoomOut: Animatable.CustomAnimation = {
  from: { transform: [{ scale: 1 }] },
  to: { transform: [{ scale: 0.9 }] },
};

const TrendingItem: React.FC<TrendingItemProps> = ({ activeItemId, item }) => {
  const [play, setPlay] = useState(false);
  const videoRef = React.useRef<any>(null); // Temporary any type to avoid type errors

  useEffect(() => {
    if (activeItemId !== item.$id && play) {
      setPlay(false);
      videoRef.current?.seek(0);
    }
  }, [activeItemId, item.$id, play]);

  return (
    <Animatable.View
      className="mr-5"
      animation={activeItemId === item.$id ? zoomIn : zoomOut}
      duration={500}
    >
      {play ? (
        <View className="w-52 h-72 rounded-[33px] mt-3 bg-white/10 overflow-hidden">
          <Video
            source={{ uri: item.video }}
            className="w-52 h-72 rounded-[33px] mt-3 bg-white/10"
            resizeMode={ResizeMode.CONTAIN}
            useNativeControls
            shouldPlay
            onPlaybackStatusUpdate={(status) => {
              if (status.didJustFinish) {
                setPlay(false);
              }
            }}
          />
        </View>
      ) : (
        <TouchableOpacity
          className="relative flex justify-center items-center"
          activeOpacity={0.7}
          onPress={() => setPlay(true)}
        >
          <ImageBackground
            source={{ uri: item.thumbnail }}
            className="w-52 h-72 rounded-[33px] my-5 overflow-hidden shadow-lg shadow-black/40"
            resizeMode="cover"
          />
          <Image
            source={icons.play}
            className="w-12 h-12 absolute"
            resizeMode="contain"
          />
        </TouchableOpacity>
      )}
    </Animatable.View>
  );
};

type TrendingProps = {
  posts: Post[];
};

const Trending: React.FC<TrendingProps> = ({ posts }) => {
  const [activeItemId, setActiveItemId] = useState<string | null>(
    posts?.[0]?.$id ?? null
  );

  const viewableItemsChanged = ({
    viewableItems,
  }: {
    viewableItems: ViewToken[];
  }) => {
    if (viewableItems.length > 0) {
      // Make sure to access the correct ID
      setActiveItemId(viewableItems[0].item.$id);
    }
  };

  return (
    <FlatList
      data={posts}
      horizontal
      keyExtractor={(item) => item.$id}
      renderItem={({ item }: ListRenderItemInfo<Post>) => (
        <TrendingItem activeItemId={activeItemId} item={item} />
      )}
      onViewableItemsChanged={viewableItemsChanged}
      viewabilityConfig={{
        itemVisiblePercentThreshold: 70,
      }}
      contentOffset={{ x: 170, y: 0 }}
    />
  );
};

export default Trending;
