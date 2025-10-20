import Story from "./Story";
import StoryFour from "./StoryFour";
import StoryTwo from "./StoryTwo";
import StoryThree from "./StoryThree";

export default function Stories() {
  return (
      <div className="px-4 sm:px-6 lg:px-14 mx-auto  bg-[var(--bgStory)]  font-header">
          <Story />
          <StoryTwo />
          <StoryThree />
          <StoryFour />
      </div>
  );
}
