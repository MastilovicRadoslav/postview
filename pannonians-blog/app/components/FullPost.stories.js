import FullPost from './FullPost.vue';

export default {
  title: 'Components/FullPost',
  component: FullPost,
}

const Template = (args) => ({
  components: { FullPost },
  setup() {
    return { args }
  },
  template: '<FullPost v-bind="args" />',
})

export const Default = Template.bind({})
Default.args = {
  title: 'How to Use Storybook in Nuxt',
  body: 'This is a full blog post rendered using the FullPost.vue component. It is now available as a testable unit in Storybook.',
}
