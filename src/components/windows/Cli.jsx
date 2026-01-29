import React from 'react'
import MacWindow from './MacWindow'
import Terminal from 'react-console-emulator'
import './cli.scss'

const Cli = ({windowName, setWindowState}) => {
    return (
        <MacWindow windowName={windowName} setWindowState={setWindowState}>
            <div className="cli-window">
                <Terminal
                    commands={{
                    echo: {
                        description: 'Display text',
                        usage: 'echo <string>',
                        fn: (...args) => args.join(' ')
                    },
                    about: {
                        description: 'Learn about me',
                        usage: 'about',
                        fn: function() {
                            return 'Full Stack Developer | React | Node.js | JavaScript'
                        }
                    },
                    projects: {
                        description: 'View my projects',
                        usage: 'projects',
                        fn: function() {
                            return 'Project 1: Portfolio\nProject 2: E-commerce App\nProject 3: Chat Application'
                        }
                    },
                    skills: {
                        description: 'List my skills',
                        usage: 'skills',
                        fn: function() {
                            return 'JavaScript, React, Node.js, MongoDB, CSS, HTML, Git'
                        }
                    },
                    contact: {
                        description: 'Get contact information',
                        usage: 'contact',
                        fn: function() {
                            return 'Email: akshansh@example.com\nGitHub: github.com/akshansh'
                        }
                    },
                }}
                    welcomeMessage={'Welcome To React Terminal!'}
                    promptLabel={'akshanshsaraf:~$'}
                    promptLabelStyle={{color:'#00ff00'}}
                />
            </div>
        </MacWindow>
    )
}

export default Cli
