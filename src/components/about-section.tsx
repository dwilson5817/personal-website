export const AboutSection = () => (
  <div className="flex flex-1">
    <div className="grid sm:grid-cols-2 gap-6 text-justify">
      <p>
        Hi, thanks for visiting my website! I’m a software engineer at Amazon,
        working on the DynamoDB console team to develop the AWS Management
        Console for DynamoDB and Amazon Keyspaces. I mostly work with TypeScript
        and React. My coding journey began with PHP, creating websites with
        login functionality, and later moved to Java with Minecraft plugins. I
        earned an MEng in Software Engineering from Queen’s University Belfast.
        Outside of work, I enjoy building full-stack apps using technologies
        like Python, Laravel, and React or Vue, and I’m also exploring Rust with
        hopes of contributing to the Linux kernel
      </p>

      <p>
        Beyond coding, I find it enjoyable to manage my own infrastructure
        because I’m curious about how things work. I’ve always found it
        rewarding to build systems from scratch, so I spend some of my free time
        on this. For example, I use Ansible to automate the setup and
        configuration of VMs on Proxmox, which host various services such as my
        email, GitLab, and game servers. When it comes to hosting static
        websites, I often turn to AWS, where my experience has helped me become
        comfortable managing infrastructure using the Cloud Development Kit
        (CDK).
      </p>
    </div>
  </div>
);
