import PostCard from './PostCard.vue';

export default {
  title: 'Components/PostCard',
  component: PostCard,
};

export const Default = {
  args: {
    id: 1,
    title: 'Example Title',
    body: 'This is a preview of a blog post rendered inside the PostCard component.',
  },
};
