import { css } from '@emotion/react';

export const footerStyles = css`
  background-color: #1a2f3f;
  color: #ffffff;
  padding: 3rem 0 1.5rem;
  margin-top: auto;

  .footer-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
  }

  .footer-section {
    h3 {
      color: #4a90e2;
      margin-bottom: 1rem;
      font-size: 1.2rem;
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;

      li {
        margin-bottom: 0.5rem;

        a {
          color: #b0b0b0;
          text-decoration: none;
          transition: color 0.2s;

          &:hover {
            color: #4a90e2;
          }
        }
      }
    }
  }

  .social-links {
    display: flex;
    gap: 1rem;

    a {
      color: #b0b0b0;
      transition: color 0.2s;

      &:hover {
        color: #4a90e2;
      }

      svg {
        display: block;
      }
    }
  }

  .footer-bottom {
    max-width: 1200px;
    margin: 2rem auto 0;
    padding: 1.5rem 1rem 0;
    border-top: 1px solid #2d2d2d;
    text-align: center;
    color: #888;
    font-size: 0.875rem;
  }
`;